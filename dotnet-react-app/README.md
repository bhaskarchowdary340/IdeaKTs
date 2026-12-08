# .NET + React app

- `Api/` – ASP.NET Core Web API (.NET 10), exposes `GET /weatherforecast`
- `client/` – React + TypeScript (Vite), shows the forecast from the API

## Run

```bash
# terminal 1
cd Api
dotnet run --launch-profile http   # http://localhost:5027

# terminal 2
cd client
npm install
npm run dev                         # http://localhost:5173 (proxies /weatherforecast to the API)
```
