import http from "http";
export type RouteHandler = {
    method: string;
    path: string;
    handler: (req: http.IncomingMessage) => Promise<any> | any;
};
export declare function registerRoute(route: RouteHandler): void;
export declare function setRouteHandlers(handlers: RouteHandler[]): void;
export declare function startServer(port: number): void;
//# sourceMappingURL=server.d.ts.map