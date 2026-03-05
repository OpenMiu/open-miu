# OpenMiu

<p align="center">
  <strong>Your Gateway to Open Source Contribution</strong>
</p>

<p align="center">
  A beginner-friendly platform that helps developers find and contribute to open source projects.
</p>

## ✨ Features

- **🔍 Discover Projects** - Find beginner-friendly repositories with "good first issue" labels
- **📚 Learning Resources** - Step-by-step guides for Git, GitHub, and open source contribution
- **🔐 GitHub Authentication** - Sign in with GitHub to get personalized recommendations
- **📊 Track Progress** - Monitor your contributions and saved repositories
- **🎨 VS Code-like UI** - Modern dark theme inspired by VS Code

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- A GitHub account
- GitHub OAuth App credentials

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/open-miu.git
   cd open-miu
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create a GitHub OAuth App**
   - Go to [GitHub Developer Settings](https://github.com/settings/developers)
   - Click "New OAuth App"
   - Fill in the details:
     - Application name: `OpenMiu`
     - Homepage URL: `http://localhost:3000`
     - Authorization callback URL: `http://localhost:3000/api/auth/callback/github`
   - Copy the Client ID and Client Secret

4. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` with your credentials:
   ```env
   GITHUB_CLIENT_ID=your_github_client_id
   GITHUB_CLIENT_SECRET=your_github_client_secret
   NEXTAUTH_SECRET=your_random_secret_key
   NEXTAUTH_URL=http://localhost:3000
   ```
   
   Generate a secret with:
   ```bash
   openssl rand -base64 32
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open [http://localhost:3000](http://localhost:3000)** in your browser

## 🏗️ Project Structure

```
open-miu/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── api/auth/          # NextAuth.js API routes
│   │   ├── auth/              # Auth pages (signin, error)
│   │   ├── dashboard/         # User dashboard
│   │   ├── explore/           # Repository exploration
│   │   ├── learn/             # Learning resources
│   │   ├── repo/              # Repository detail pages
│   │   ├── globals.css        # Global styles with VS Code theme
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Landing page
│   ├── components/            # React components
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Footer.tsx
│   │   ├── RepositoryCard.tsx
│   │   ├── IssueCard.tsx
│   │   └── Providers.tsx
│   └── types/                 # TypeScript types
├── public/                    # Static assets (place your logo here)
├── .env.example              # Environment variables template
└── package.json
```

## 🎨 Adding Your Logo

Place your logo in the `public/` directory:
- `public/logo.png` or `public/logo.svg`

Then update the Header component to use your logo:
```tsx
// src/components/Header.tsx
<Image src="/logo.png" alt="OpenMiu" width={32} height={32} />
```

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) with App Router
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Authentication**: [NextAuth.js](https://next-auth.js.org/)
- **GitHub API**: [Octokit](https://github.com/octokit/rest.js)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Language**: TypeScript

## 📝 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🤝 Contributing

We welcome contributions! This project itself is beginner-friendly.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Inspired by the VS Code design language
- Built for the open source community
- Made with ❤️ for beginners

