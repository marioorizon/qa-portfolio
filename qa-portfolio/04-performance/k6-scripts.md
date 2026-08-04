# Testes de Performance — k6

### Smoke test
```javascript
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 1,
  duration: '30s',
};

export default function () {
  const res = http.get('https://api.homolog.estoque-ti.local/ativos');
  check(res, { 'status é 200': (r) => r.status === 200 });
  sleep(1);
}
```

### Load test
```javascript
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '2m', target: 50 },
    { duration: '5m', target: 50 },
    { duration: '2m', target: 0 },
  ],
  thresholds: {
    http_req_duration: ['p(95)<2000'],
    http_req_failed: ['rate<0.01'],
  },
};

export default function () {
  const res = http.get('https://api.homolog.estoque-ti.local/ativos');
  check(res, { 'status é 200': (r) => r.status === 200 });
  sleep(1);
}
```

### Stress test
```javascript
export const options = {
  stages: [
    { duration: '2m', target: 100 },
    { duration: '5m', target: 200 },
    { duration: '2m', target: 300 },
    { duration: '5m', target: 0 },
  ],
};
```

### Spike test
```javascript
export const options = {
  stages: [
    { duration: '10s', target: 5 },
    { duration: '1m', target: 500 }, // pico súbito, simula campanha de marketing
    { duration: '10s', target: 5 },
  ],
};
```

**Motivação do spike test:** o Sales Agent IA pode gerar picos de tráfego quando uma campanha dispara respostas simultâneas de vários leads — o cenário mais crítico de carga do sistema.
