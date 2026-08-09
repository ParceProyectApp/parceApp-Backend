export default () => ({
    port: parseInt(process.env.PORT || '4000', 10),
    nodeEnv: process.env.NODE_ENV || 'development',

    cors: {
        allowedOrigins: [
            process.env.FRONTEND_URL || 'http://localhost:3000',
            process.env.MOBILE_APP_URL || 'http://localhost:8081',
        ],
    },

    rateLimits: {
        ttl: parseInt(process.env.RATE_LIMIT_TTL || '60', 10),
        max: parseInt(process.env.RATE_LIMIT_MAX || '100', 10),
    }
})