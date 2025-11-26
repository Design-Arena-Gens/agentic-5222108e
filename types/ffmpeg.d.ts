declare module '@ffmpeg/ffmpeg' {
  export class FFmpeg {
    loaded: boolean;
    load(options?: any): Promise<void>;
    writeFile(path: string, data: any): Promise<void>;
    readFile(path: string): Promise<Uint8Array>;
    exec(args: string[]): Promise<void>;
    on(event: 'progress' | 'log', cb: (data: any) => void): void;
  }
}

declare module '@ffmpeg/util' {
  export function fetchFile(input: any): Promise<Uint8Array>;
}
