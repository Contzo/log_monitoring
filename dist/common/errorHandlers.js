export function logError(error, logger, prefix) {
    const message = error instanceof Error ? error.message : String(error);
    const stack = error instanceof Error ? error.stack : undefined;
    logger.error(prefix ? `${prefix}: ${message}` : message, stack);
}
//# sourceMappingURL=errorHandlers.js.map