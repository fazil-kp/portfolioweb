const audioPool = new Map<string, HTMLAudioElement>();

export class SoundHelper {
  static play(assetPath: string): void {
    try {
      const normalized = assetPath.startsWith('/')
        ? assetPath
        : assetPath.startsWith('assets/')
          ? `/${assetPath}`
          : `/assets/${assetPath}`;

      let audio = audioPool.get(normalized);
      if (!audio) {
        audio = new Audio(normalized);
        audio.preload = 'auto';
        audioPool.set(normalized, audio);
      }

      audio.currentTime = 0;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Browsers may block audio prior to a user gesture; fail silently.
        });
      }
    } catch {
      // Ignore audio errors cleanly
    }
  }
}
