// Simple smoke test for backend API
// Usage: node test-api.js (backend must be running on localhost:5000)

const axios = require('axios');

const BASE = 'http://localhost:5000/api';

async function test() {
  try {
    console.log('Testing backend API...\n');

    // Test signup
    console.log('1. Signup test user...');
    const signupRes = await axios.post(`${BASE}/auth/signup`, {
      name: 'Test User',
      email: `test${Date.now()}@example.com`,
      password: 'test123'
    });
    console.log('✅ Signup successful. Token received.\n');

    const token = signupRes.data.token;

    // Test create post
    console.log('2. Creating a post...');
    const postRes = await axios.post(`${BASE}/posts`, {
      text: 'Hello from smoke test!'
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ Post created.\n');

    const postId = postRes.data._id;

    // Test get posts
    console.log('3. Fetching all posts...');
    const feedRes = await axios.get(`${BASE}/posts`);
    console.log(`✅ Found ${feedRes.data.length} posts.\n`);

    // Test like
    console.log('4. Liking the post...');
    await axios.post(`${BASE}/posts/${postId}/like`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ Post liked.\n');

    // Test comment
    console.log('5. Commenting on the post...');
    await axios.post(`${BASE}/posts/${postId}/comment`, {
      text: 'Nice post!'
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ Comment added.\n');

    console.log('🎉 All tests passed!');
  } catch (err) {
    console.error('❌ Test failed:', err.response?.data || err.message || err);
    console.error('Full error:', err);
    process.exit(1);
  }
}

test();
