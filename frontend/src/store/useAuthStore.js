import {create} from 'zustand';

export const useAuthStore = create((set) => ({
    authUser: {name: "ubai", _id: "12345", age: 22},
    isLoggedIn: false,

    login: () => {
        console.log("logged in");
        set({ isLoggedIn: true });
    }
}));