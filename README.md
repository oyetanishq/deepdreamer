<h1 align="center">DeepDreamer</h1>

<img width="1566" height="1018" alt="image" src="https://github.com/user-attachments/assets/d11605b0-a11c-493e-a374-31449e8e5d76" />

- checkout here: [deepdreamer.tanishqsingh.com](https://deepdreamer.tanishqsingh.com)
- youtube demo: [https://youtu.be/rHphx3ijfcI](https://youtu.be/rHphx3ijfcI)

### What can you do?
- create multiple watchlist, each tracking multiple stocks
- overall account performamce
- make trade (intraday market squareoff-ims, regular)
- market analysis - with different indicators on real historical data
- simulate real trading experience
- create trading algorithms
- backtest those custom algorithms on any stock, any interval
- different indicators given for creating trading algorithms

<img width="1566" height="1018" alt="image" src="https://github.com/user-attachments/assets/8452dc4a-a6a4-44d7-8ffa-19749fea52ff" />

### Technologies User
- Frontend: react, vite, tailwindcss, zustand
- Backend: AWS - api gateway, lambda, dynamodb, sam

### To run locally?
- Frontend
```bash
# need nodejs, yarn
cd web

yarn install
yarn run dev
```

- Backend
```bash
# need aws account, aws sam cli, docker
cd rest-api

sam build
sam local start-api --env-vars temp-env.json
```
