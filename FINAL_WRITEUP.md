<h1 align="center">Technical Writeup</h1>

### System architecture
- **backend** is deployed to aws, and is based on microservice architecture, where each module is divided into smalled code pice, inside `rest-api/template.yaml` you can find each service, like auth, watchlist, trade, historical-data
- **frontend** is build with react, tailwindcss, and vite which is compiled to static files and handled by vercel cdn (~1.89 sec without cache, ~850ms with cache)


### Core functionality
- create multiple watchlist, each tracking multiple stocks
- overall account performamce
- make trade (intraday market squareoff-ims, regular)
- market analysis - with different indicators on real historical data
- simulate real trading experience
- create trading algorithms
- backtest those custom algorithms on any stock, any interval
- different indicators given for creating trading algorithms

### Innovation Layer feature
- not implemented

### Stress testing report
- none

### Challenges faced
- procastination

### Learnings & improvements
- learned about aws sam cli, and aws cloud formation stack configuration file.
- aws lambda layers with cloud stack

### Approximate deployment cost estimation
- frontend: only static files no ssr (each request takes ~3.5MB), and vercel gives 100GB / month free, soo ~ 30K free user)
  if better deployed to aws s3 then $0.09 / GB outboud, 1024 MB / 3.5 MB / $0.09 = ~40 page request / ₹1

- backend: deployed to aws
  if assume each user visits each page 3-4 times a day making like 30 requests.
  making api call total of (assume double) 2*30 = 60.
  lamdba cost for cpu compute & request - $0.0000166667 for every GB second, and $0.20 / 1 Million requests,
  assuming MAU 1 lakh = 1,00,000 * 60 * (1 sec each req) * 0.0000166667 * 80 (1$) = ₹100 / month, and as req is within free limits = 0

  api gateway - $3.50 per million req - 1 lakh * 3.5 * 80 = ₹28 per month

  dynamodb - 25GB (free), and 25 RCU/WRU (free) it means 25 read/write per sec of ~1kb.
  ig it will be within our limits.
  
