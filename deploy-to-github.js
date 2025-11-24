#!/usr/bin/env node

import { execSync } from 'child_process';
import { Octokit } from '@octokit/rest';
import fs from 'fs';

let connectionSettings;

async function getAccessToken() {
  if (connectionSettings && connectionSettings.settings.expires_at && new Date(connectionSettings.settings.expires_at).getTime() > Date.now()) {
    return connectionSettings.settings.access_token;
  }
  
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=github',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  const accessToken = connectionSettings?.settings?.access_token || connectionSettings.settings?.oauth?.credentials?.access_token;

  if (!connectionSettings || !accessToken) {
    throw new Error('GitHub not connected');
  }
  return accessToken;
}

async function deployToGithub() {
  try {
    console.log('📦 Preparing to deploy to GitHub...\n');

    const accessToken = await getAccessToken();
    const octokit = new Octokit({ auth: accessToken });

    // Get authenticated user
    const { data: user } = await octokit.rest.users.getAuthenticated();
    console.log(`✅ Connected as: ${user.login}\n`);

    const repoName = 'rolsaconnect';
    const repoDescription = 'A clean, modern green energy platform with carbon footprint calculator';

    // Check if repo exists
    let repoExists = false;
    try {
      await octokit.rest.repos.get({
        owner: user.login,
        repo: repoName,
      });
      repoExists = true;
      console.log(`📂 Repository '${repoName}' already exists\n`);
    } catch (error) {
      if (error.status === 404) {
        console.log(`📂 Creating new repository '${repoName}'...\n`);
        await octokit.rest.repos.createForAuthenticatedUser({
          name: repoName,
          description: repoDescription,
          private: false,
          auto_init: false,
        });
      } else {
        throw error;
      }
    }

    // Initialize git if not already done
    if (!fs.existsSync('.git')) {
      console.log('🔧 Initializing git repository...');
      execSync('git init', { stdio: 'inherit' });
      execSync('git config user.name "RolsaConnect Bot"', { stdio: 'inherit' });
      execSync('git config user.email "bot@rolsaconnect.local"', { stdio: 'inherit' });
      console.log('✅ Git initialized\n');
    }

    // Add remote
    try {
      execSync(`git remote remove origin`, { stdio: 'ignore' });
    } catch (e) {}

    const remoteUrl = `https://${accessToken}@github.com/${user.login}/${repoName}.git`;
    execSync(`git remote add origin ${remoteUrl}`, { stdio: 'inherit' });
    console.log('✅ Git remote added\n');

    // Add all files
    console.log('📝 Staging files...');
    execSync('git add .', { stdio: 'inherit' });

    // Check if there are changes
    try {
      const status = execSync('git status --porcelain').toString();
      if (!status) {
        console.log('✅ All files already up to date\n');
        return;
      }
    } catch (e) {}

    // Commit
    console.log('💾 Creating commit...');
    try {
      execSync('git commit -m "Initial commit: RolsaConnect green energy platform"', { stdio: 'inherit' });
    } catch (e) {
      // Might already be committed
      console.log('ℹ️  No new changes to commit\n');
    }

    // Push to GitHub
    console.log('🚀 Pushing to GitHub...');
    execSync('git push -u origin main', { stdio: 'inherit' }).catch(() => {
      // Try master if main doesn't exist
      execSync('git push -u origin master', { stdio: 'inherit' });
    });

    console.log('\n✅ Successfully deployed to GitHub!');
    console.log(`📍 Repository: https://github.com/${user.login}/${repoName}`);

  } catch (error) {
    console.error('❌ Deployment failed:', error.message);
    process.exit(1);
  }
}

deployToGithub();
