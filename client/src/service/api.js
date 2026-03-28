import axios from 'axios';
import { API_BASE_URL } from './config';

export const authenticateLogin = async (user) => {
    try {
        return await axios.post(`${API_BASE_URL}/login`, user)
    } catch (error) {
        console.log('Error while calling login API: ', error);
    }
}

export const authenticateSignup = async (user) => {
    try {
        return await axios.post(`${API_BASE_URL}/signup`, user)
    } catch (error) {
        console.log('Error while calling Signup API: ', error);
    }
}

export const getProductById = async (id) => {
    try {
        return await axios.get(`${API_BASE_URL}/product/${id}`);
    } catch (error) {
        console.log('Error while getting product by id response', error);
    }
}

export  const payUsingPaytm = async (data) => {
    try {
        let response = await axios.post(`${API_BASE_URL}/payment`, data);
        return response.data;
    } catch (error) {
        console.log('Error', error);
    }
}