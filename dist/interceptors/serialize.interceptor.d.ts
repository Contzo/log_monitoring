import { NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
interface ClassConstructor<T = object> {
    new (...args: any[]): T;
}
export declare function Serialize<T extends object>(dto: ClassConstructor<T>): MethodDecorator & ClassDecorator;
export declare class SerializeInterceptor<T extends object> implements NestInterceptor<unknown, T> {
    private readonly dto;
    constructor(dto: ClassConstructor<T>);
    intercept(_context: ExecutionContext, next: CallHandler): Observable<T>;
}
export {};
