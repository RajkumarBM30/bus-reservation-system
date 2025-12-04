import { User, Booking } from '../types';

const USERS_KEY = 'yatra_users_v1';
const BOOKINGS_KEY = 'yatra_bookings_v1';
const CURRENT_USER_KEY = 'yatra_current_user_v1';

// --- Auth & User Management ---

export const saveUser = (user: User): void => {
  const users = getUsers();
  users.push(user);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const getUsers = (): User[] => {
  const data = localStorage.getItem(USERS_KEY);
  return data ? JSON.parse(data) : [];
};

export const findUser = (email: string): User | undefined => {
  return getUsers().find(u => u.email === email);
};

export const loginUser = (email: string, password: string): User | null => {
  const user = findUser(email);
  if (user && user.password === password) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    return user;
  }
  return null;
};

export const logoutUser = (): void => {
  localStorage.removeItem(CURRENT_USER_KEY);
};

export const getCurrentUser = (): User | null => {
  const data = localStorage.getItem(CURRENT_USER_KEY);
  return data ? JSON.parse(data) : null;
};

// --- Bookings Management ---

export const saveBooking = (booking: Booking): void => {
  const bookings = getAllBookings();
  bookings.push(booking);
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
};

export const getAllBookings = (): Booking[] => {
  const data = localStorage.getItem(BOOKINGS_KEY);
  return data ? JSON.parse(data) : [];
};

export const getUserBookings = (userId: string): Booking[] => {
  return getAllBookings().filter(b => b.userId === userId).sort((a, b) => new Date(b.bookedAt).getTime() - new Date(a.bookedAt).getTime());
};
