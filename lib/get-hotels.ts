
import seed from '@/data/seed-hotels.json';

export type Listing = {
  id: string;
  name: string;
  description?: string;
  published?: boolean;
  showText?: boolean;
  artworkHasName?: boolean;
  category: string;
  image: string;
  phone: string;
  booking: string;
  directions: string;
};

export type Hotel = {
  id: string;
  name: string;
  location: string;
  welcomeImage?: string;
  welcomeEnabled?: boolean;
  welcomeLogo?: string;
  welcomeText?: string;
  welcomeDisplayMode?: 'logo' | 'text' | 'both';
  welcomePosition?: 'top-left' | 'top-center' | 'top-right' | 'middle-left' | 'middle-center' | 'middle-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';
  listings: Listing[];
  mode?: "demo" | "live";
  published?: boolean;
};

export async function getHotels(): Promise<Hotel[]> {
  const token = process.env.GITHUB_HOTELS_TOKEN;

  if (!token) return seed.hotels as Hotel[];

  // Preview reads test hotels; production reads live hotels.
  // This test build is always pinned to the isolated hotel data branch.
  const branch = 'feature-hotel-welcome-preview';

  try {
    const url =
      `https://api.github.com/repos/TheList-2026/The-List-V2/contents/data/shared-hotels.json?ref=${encodeURIComponent(branch)}`;

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error(`GitHub returned ${response.status}`);
    }

    const file = await response.json();

    let raw = '';

    if (file.content) {
      raw = Buffer.from(
        file.content.replace(/\s/g, ''),
        'base64'
      ).toString('utf8');
    } else if (file.download_url) {
      const download = await fetch(file.download_url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: 'no-store',
      });

      if (!download.ok) {
        throw new Error('Could not download hotel data');
      }

      raw = await download.text();
    }

    const parsed = JSON.parse(raw);

    if (!Array.isArray(parsed.hotels)) {
      throw new Error('Invalid hotel data');
    }

    return parsed.hotels as Hotel[];
  } catch (error) {
    console.error('Unable to load shared hotels:', error);
    throw new Error('Live hotel data is temporarily unavailable.');
  }
}
