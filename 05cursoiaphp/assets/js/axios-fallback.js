(function attachAxiosFallback() {
    if (window.axios) {
        return;
    }

    function buildOptions(method, payload, config) {
        const headers = { ...(config?.headers || {}) };
        const options = {
            method,
            headers,
        };

        if (payload instanceof FormData) {
            options.body = payload;
            delete headers['Content-Type'];
            return options;
        }

        if (payload !== undefined) {
            headers['Content-Type'] = 'application/json';
            options.body = JSON.stringify(payload);
        }

        return options;
    }

    async function request(method, url, payload, config) {
        const response = await fetch(url, buildOptions(method, payload, config));
        const data = await response.json().catch(function parseError() {
            return null;
        });

        if (!response.ok) {
            const error = new Error(data?.message || 'Request failed');
            error.response = { data: data || {}, status: response.status };
            throw error;
        }

        return {
            data: data || {},
            status: response.status,
        };
    }

    window.axios = {
        create: function create(defaultConfig) {
            return {
                get: function get(url, config) {
                    return request('GET', url, undefined, { ...(defaultConfig || {}), ...(config || {}) });
                },
                post: function post(url, payload, config) {
                    return request('POST', url, payload, { ...(defaultConfig || {}), ...(config || {}) });
                },
            };
        },
    };
}());
