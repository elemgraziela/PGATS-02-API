import { group, sleep } from 'k6';
import http from 'k6/http';
import { Trend } from 'k6/metrics';
import { SharedArray } from 'k6/data';
import { getBaseUrl, ensureStatus } from './helpers/utils.js';
import { registerUser, loginUser } from './helpers/auth.js';


const transferData = new SharedArray('transferData', function () {
  return JSON.parse(open('./data/transferencia.data.json'));
});

export const options = {
  stages: [
    { duration: '10s', target: 20 },
    { duration: '30s', target: 20 },
    { duration: '10s', target: 0 },
  ],
  thresholds: {
    'http_req_duration': ['p(95)<2000']
  }
};

const transferTrend = new Trend('transfer_duration');

export function setup() {
  const baseUrl = getBaseUrl();

  group('Setup: Pre-register maria and data users', function () {
    registerUser(baseUrl, 'maria', 'maria123!');
  
    transferData.forEach((u) => {
      registerUser(baseUrl, u.username, u.password);
    });
  });
  return { baseUrl };
}

export default function (data) {
  const baseUrl = data.baseUrl;
  
  const vuIndex = __VU - 1;
  const user = transferData[vuIndex % transferData.length];
  const username = user.username;
  const password = user.password;
  console.log(`VU ${__VU} using user ${username}`);

  group('Main flow: register -> login -> transfer', function () {
    group('Register user', function () {
      const res = registerUser(baseUrl, username, password);
      ensureStatus(res, 201);
    });

    group('Login user', function () {
      const res = loginUser(baseUrl, username, password);
      ensureStatus(res, 200);
    });

    group('Make transfer', function () {
      const url = `${baseUrl}/transfers`;
      const payload = JSON.stringify({ from: username, to: 'maria', value: 1000 });
      const params = { headers: { 'Content-Type': 'application/json' } };
      const res = http.post(url, payload, params);
      ensureStatus(res, 200);
      if (res && res.timings && typeof res.timings.duration === 'number') {
        transferTrend.add(res.timings.duration);
      }
    });
  });

  sleep(1);
}
