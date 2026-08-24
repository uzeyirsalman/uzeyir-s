# 🚀 App Launchpad (Home Portal)

A unified web portal and launcher for your collection of web apps.

---

## 📱 Live Hosted App Links

| App Name | Live Web URL | Firebase Project ID |
| :--- | :--- | :--- |
| **Summer Academy** | [https://summeracademy.web.app](https://summeracademy.web.app) | `summeracademy` |
| **Cookbook** | [https://cookbook-usle.web.app](https://cookbook-usle.web.app) | `cookbook-usle` |
| **Caveman Game** | [https://cavemangame.web.app/](https://cavemangame.web.app/) | `cavemangame` |
| **Scorekeeper** | [https://gamescorekeeper.web.app](https://gamescorekeeper.web.app) | `gamescorekeeper` |

---

## 🛠️ Local Development

You can open `index.html` directly in your browser or run:

```bash
npx serve .
# or
python -m http.server 8080
```
Then visit `http://localhost:8080`.

---

## 🔥 Firebase Deployment for Home Portal

1. Associate with your Firebase project or initialize:
   ```bash
   firebase init hosting
   ```
2. Deploy:
   ```bash
   firebase deploy --only hosting
   ```
