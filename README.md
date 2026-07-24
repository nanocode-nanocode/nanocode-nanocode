

### Installation

```bash
# YOLO
curl -fsSL https://nanocode.ai/install | bash

# Package managers
npm i -g nanocode-ai@latest        # or bun/pnpm/yarn
scoop install nanocode             # Windows
choco install nanocode             # Windows
brew install nanocode-nanocode/tap/nanocode # macOS and Linux (recommended, always up to date)
brew install nanocode              # macOS and Linux (official brew formula, updated less)
sudo pacman -S nanocode            # Arch Linux (Stable)
paru -S nanocode-bin               # Arch Linux (Latest from AUR)
mise use -g nanocode               # Any OS
nix run nixpkgs#nanocode           # or github:nanocode-nanocode/nanocode-nanocode for latest dev branch
```

> [!TIP]
> Remove versions older than 0.1.x before installing.

### Desktop App (BETA)

Nanocode is also available as a desktop application. Download directly from the [releases page](https://github.com/nanocode-nanocode/nanocode-nanocode/releases) or [nanocode.ai/download](https://nanocode.ai/download).

| Platform              | Download                           |
| --------------------- | ---------------------------------- |
| macOS (Apple Silicon) | `nanocode-desktop-mac-arm64.dmg`   |
| macOS (Intel)         | `nanocode-desktop-mac-x64.dmg`     |
| Windows               | `nanocode-desktop-windows-x64.exe` |
| Linux                 | `.deb`, `.rpm`, or `.AppImage`     |

```bash
# macOS (Homebrew)
brew install --cask nanocode-desktop
# Windows (Scoop)
scoop bucket add extras; scoop install extras/nanocode-desktop
```

#### Installation Directory

The install script respects the following priority order for the installation path:

1. `$NANOCODE_INSTALL_DIR` - Custom installation directory
2. `$XDG_BIN_DIR` - XDG Base Directory Specification compliant path
3. `$HOME/bin` - Standard user binary directory (if it exists or can be created)
4. `$HOME/.nanocode/bin` - Default fallback

```bash
# Examples
NANOCODE_INSTALL_DIR=/usr/local/bin curl -fsSL https://nanocode.ai/install | bash
XDG_BIN_DIR=$HOME/.local/bin curl -fsSL https://nanocode.ai/install | bash
```
