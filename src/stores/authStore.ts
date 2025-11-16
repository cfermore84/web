import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: null as null | { id: number; name: string; role: 'guest' | 'user' | 'admin' },
    }),
    getters: {
        isLogged: (state) => !!state.user && state.user.role !== 'guest',
        role: (state) => state.user?.role ?? 'guest',
    },
    actions: {
        login(username: string, password: string) {
            // TODO: Implement login
            console.log(`Do login with ${username} and ${password}`)
        },
        logout() { this.user = null },
    },
})