class slhttp {
    
    async get(url) {
        const response = await fetch(url)
        if(response.status >= 200 && response.status <300) {
            const data = await response.json();
            return data;
        }
        throw new Error(`Error: ${response.status} | ${response.statusText}`);
    }
    async post(url,data) {
        const reqOptions = {
            method: "POST",
            headers: {
                "Content-Type" : "application/json",
            },
            body:JSON.stringify(data),
        };
        const response = await fetch(url,reqOptions)
        if(response.status >= 200 && response.status <300) {
            const data = await response.json();
            return data;
        }
        throw new Error(`Error: ${response.status} | ${response.statusText}`);
    }
    async put(url,data) {
        const reqOptions = {
            method: "PUT",
            headers: {
                "Content-Type" : "application/json",
            },
            body:JSON.stringify(data),
        };
        const response = await fetch(url,reqOptions)
        if(response.status >= 200 && response.status <300) {
            const data = await response.json();
            return data;
        }
        throw new Error(`Error: ${response.status} | ${response.statusText}`);
    }
    async delete(url) {
         const reqOptions = {
            method: "DELETE",
        };
        const response = await fetch(url)
        if(response.status >= 200 && response.status <300) {
            const data = await response.json();
            return data;
        }
        throw new Error(`Error: ${response.status} | ${response.statusText}`);
    }
}