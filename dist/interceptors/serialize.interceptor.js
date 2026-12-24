import { UseInterceptors, } from '@nestjs/common';
import { map } from 'rxjs';
import { plainToInstance } from 'class-transformer';
export function Serialize(dto) {
    return UseInterceptors(new SerializeInterceptor(dto));
}
export class SerializeInterceptor {
    dto;
    constructor(dto) {
        this.dto = dto;
    }
    intercept(_context, next) {
        return next.handle().pipe(map((data) => plainToInstance(this.dto, data, { excludeExtraneousValues: true })));
    }
}
//# sourceMappingURL=serialize.interceptor.js.map