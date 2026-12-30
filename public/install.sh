#!/usr/bin/env bash
set -euo pipefail

REPO="pratapP3453S/contextos"
INSTALL_DIR="${COS_INSTALL_DIR:-$HOME/.local/bin}"

OS="$(uname -s | tr '[:upper:]' '[:lower:]')"
ARCH="$(uname -m)"

case "$OS" in
  linux) GOOS="linux" ;;
  darwin) GOOS="darwin" ;;
  *) echo "Unsupported OS: $OS (download manually from https://github.com/$REPO/releases)" >&2; exit 1 ;;
esac

case "$ARCH" in
  x86_64|amd64) GOARCH="amd64" ;;
  arm64|aarch64) GOARCH="arm64" ;;
  *) echo "Unsupported architecture: $ARCH" >&2; exit 1 ;;
esac

if [ "$GOOS" = "darwin" ] && [ "$GOARCH" = "amd64" ]; then
  echo "Prebuilt macOS binary is currently arm64 only. Use 'go install github.com/$REPO/cmd/cos@latest' on Intel Mac." >&2
  exit 1
fi
if [ "$GOOS" = "linux" ] && [ "$GOARCH" = "arm64" ]; then
  echo "Prebuilt Linux binary is currently amd64 only. Use 'go install github.com/$REPO/cmd/cos@latest' on Linux arm64." >&2
  exit 1
fi

echo "Fetching latest ContextOS release..."
TAG="$(curl -fsSL "https://api.github.com/repos/$REPO/releases/latest" | grep -m1 '"tag_name"' | sed -E 's/.*"([^"]+)".*/\1/')"
if [ -z "$TAG" ]; then
  echo "Could not determine latest release tag from GitHub." >&2
  exit 1
fi

ASSET="cos_${TAG}_${GOOS}_${GOARCH}.tar.gz"
URL="https://github.com/$REPO/releases/download/$TAG/$ASSET"
SHA_URL="https://github.com/$REPO/releases/download/$TAG/cos_${TAG}_${GOOS}_${GOARCH}.sha256"

TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

echo "Downloading $ASSET..."
curl -fsSL "$URL" -o "$TMP_DIR/$ASSET"

if curl -fsSL "$SHA_URL" -o "$TMP_DIR/checksum.sha256" 2>/dev/null; then
  EXPECTED="$(awk '{print $1}' "$TMP_DIR/checksum.sha256")"
  if command -v sha256sum >/dev/null 2>&1; then
    ACTUAL="$(sha256sum "$TMP_DIR/$ASSET" | awk '{print $1}')"
  elif command -v shasum >/dev/null 2>&1; then
    ACTUAL="$(shasum -a 256 "$TMP_DIR/$ASSET" | awk '{print $1}')"
  else
    ACTUAL=""
  fi
  if [ -n "$ACTUAL" ] && [ "$EXPECTED" != "$ACTUAL" ]; then
    echo "SHA256 mismatch! Expected $EXPECTED, got $ACTUAL." >&2
    exit 1
  fi
fi

tar -xzf "$TMP_DIR/$ASSET" -C "$TMP_DIR"
mkdir -p "$INSTALL_DIR"
TARGET="$INSTALL_DIR/cos"
IS_REINSTALL=0
if [ -e "$TARGET" ]; then
  IS_REINSTALL=1
  echo "Replacing existing installation at $TARGET..."
fi
rm -f "$INSTALL_DIR/cos.new"
mv -f "$TMP_DIR/cos" "$INSTALL_DIR/cos.new"
chmod +x "$INSTALL_DIR/cos.new"
mv -f "$INSTALL_DIR/cos.new" "$TARGET"

if [ "$IS_REINSTALL" -eq 1 ]; then
  echo "Reinstalled ContextOS $TAG cleanly at $TARGET"
else
  echo "Installed ContextOS $TAG to $TARGET"
fi
case ":$PATH:" in
  *":$INSTALL_DIR:"*) ;;
  *) echo "Add to your PATH: export PATH=\"$INSTALL_DIR:\$PATH\"" ;;
esac
echo "Run: cos init"
