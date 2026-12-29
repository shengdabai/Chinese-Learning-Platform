export interface StaticRequest {
  url?: string;
  method?: string;
  headers: {
    accept?: string;
    [key: string]: string | undefined;
  };
}

export interface StaticResponse {
  writeHead(status: number, headers: Record<string, string | number>): void;
  end(data?: Buffer | string): void;
}

export function createStaticHandler(
  directory: string
): (req: StaticRequest, res: StaticResponse) => Promise<void>;
