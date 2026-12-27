// Desktop client downloads. A release bump changes CLIENT_VERSION only.

export const CLIENT_VERSION = "0.1.0-rc.2";

export function releaseAsset(file: string): string {
  return `https://github.com/capybara-hq/clients/releases/download/v${CLIENT_VERSION}/${file}`;
}

export type PlatformId = "mac" | "windows" | "linux";
export type DownloadRowId =
  "mac-dmg" | "mac-zip" | "win-x64" | "win-arm64" | "linux-x64" | "linux-arm64";
export interface DownloadRow {
  id: DownloadRowId;
  ext: string;
  href?: string;
}

export const MAC_DMG = releaseAsset(`Capybara-${CLIENT_VERSION}-universal.dmg`);

export const PLATFORMS: readonly { id: PlatformId; live: boolean; rows: readonly DownloadRow[] }[] =
  [
    {
      id: "mac",
      live: true,
      rows: [
        { id: "mac-dmg", ext: ".dmg", href: MAC_DMG },
        {
          id: "mac-zip",
          ext: ".zip",
          href: releaseAsset(`Capybara-${CLIENT_VERSION}-universal-mac.zip`),
        },
      ],
    },
    {
      id: "windows",
      live: false,
      rows: [
        { id: "win-x64", ext: ".exe" },
        { id: "win-arm64", ext: ".exe" },
      ],
    },
    {
      id: "linux",
      live: false,
      rows: [
        { id: "linux-x64", ext: ".deb · .AppImage" },
        { id: "linux-arm64", ext: ".deb" },
      ],
    },
  ];
