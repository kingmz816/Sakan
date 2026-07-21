import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

export const api = axios.create({ baseURL: BASE_URL });

export const getAreas = () => api.get("/areas/").then(r => r.data);

export const getListings = (params) => api.get("/listings/", { params }).then(r => r.data);

export const getListing = (id) => api.get(`/listings/${id}/`).then(r => r.data);

export const contactListing = (id, viewerPhone) =>
  api.post(`/listings/${id}/contact/`, { viewer_phone: viewerPhone }).then(r => r.data);

export const getReviews = (id) => api.get(`/listings/${id}/reviews/`).then(r => r.data);

export const postReview = (id, payload) =>
  api.post(`/listings/${id}/reviews/`, payload).then(r => r.data);

export const reportListing = (id, payload) =>
  api.post(`/listings/${id}/report/`, payload).then(r => r.data);

export const getMyReviews = (phone) => api.get("/reviews/mine/", { params: { phone } }).then(r => r.data);
