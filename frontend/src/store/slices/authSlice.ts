import {
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";

import api from "../../services/api";

import type {
  AuthState,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  User,
} from "../../types";

import { STORAGE_KEYS } from "../../utils/constants";

import type { RootState } from "../store";

const getStoredUser = (): User | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.USER);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    localStorage.removeItem(STORAGE_KEYS.USER);
    return null;
  }
};

const initialState: AuthState = {
  user: getStoredUser(),

  token: localStorage.getItem(STORAGE_KEYS.TOKEN),

  loading: false,

  error: null,

  isAuthenticated: !!localStorage.getItem(
    STORAGE_KEYS.TOKEN
  ),
};

const getErrorMessage = (
  error: unknown,
  fallback: string
): string => {
  if (
    typeof error === "object" &&
    error !== null &&
    "response" in error
  ) {
    const response = (
      error as {
        response?: unknown;
      }
    ).response;

    if (
      typeof response === "object" &&
      response !== null &&
      "data" in response
    ) {
      const data = (
        response as {
          data?: unknown;
        }
      ).data;

      if (
        typeof data === "object" &&
        data !== null &&
        "message" in data &&
        typeof (
          data as {
            message?: unknown;
          }
        ).message === "string"
      ) {
        return (
          data as {
            message: string;
          }
        ).message;
      }

      if (typeof data === "string" && data.trim()) {
        return data;
      }
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
};

/* =========================
   LOGIN
========================= */

export const loginUser = createAsyncThunk<
  LoginResponse,
  LoginRequest,
  {
    rejectValue: string;
  }
>(
  "auth/login",

  async (
    credentials,
    { rejectWithValue }
  ) => {
    try {
      const response =
        await api.post<LoginResponse>(
          "/auth/login",
          credentials
        );

      localStorage.setItem(
        STORAGE_KEYS.TOKEN,
        response.data.token
      );

      localStorage.setItem(
        STORAGE_KEYS.USER,
        JSON.stringify(
          response.data.user
        )
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(
          error,
          "Login failed"
        )
      );
    }
  }
);

/* =========================
   REGISTER
========================= */

interface RegisterApiPayload {
  token?: string;
  user?: User;
  data?: {
    token?: string;
    user?: User;
  };
}

export const registerUser =
  createAsyncThunk<
    { token?: string; user?: User },
    RegisterRequest,
    {
      rejectValue: string;
    }
  >(
    "auth/register",

    async (
      userData,
      { rejectWithValue }
    ) => {
      try {
        const response =
          await api.post<RegisterApiPayload>(
            "/auth/register",
            userData
          );

        const payload = response.data?.data ?? response.data;
        const token = payload?.token;
        const user = payload?.user;

        if (token && user) {
          localStorage.setItem(STORAGE_KEYS.TOKEN, token);
          localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
        }

        return { token, user };
      } catch (error) {
        return rejectWithValue(
          getErrorMessage(
            error,
            "Registration failed"
          )
        );
      }
    }
  );

/* =========================
   AUTH SLICE
========================= */

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    /* =========================
       LOGOUT
    ========================= */

    logout(state) {
      localStorage.removeItem(
        STORAGE_KEYS.TOKEN
      );

      localStorage.removeItem(
        STORAGE_KEYS.USER
      );

      state.user = null;

      state.token = null;

      state.loading = false;

      state.error = null;

      state.isAuthenticated = false;
    },

    /* =========================
       CLEAR ERROR
    ========================= */

    clearError(state) {
      state.error = null;
    },

    /* =========================
       SET USER
       Used after profile update
    ========================= */

    setUser(
      state,
      action
    ) {
      state.user = action.payload;

      // Keep localStorage synchronized
      localStorage.setItem(
        STORAGE_KEYS.USER,
        JSON.stringify(
          action.payload
        )
      );
    },
  },

  /* =========================
     ASYNC ACTIONS
  ========================= */

  extraReducers: (
    builder
  ) => {
    builder

      /* =========================
         LOGIN PENDING
      ========================= */

      .addCase(
        loginUser.pending,
        (state) => {
          state.loading = true;

          state.error = null;
        }
      )

      /* =========================
         LOGIN SUCCESS
      ========================= */

      .addCase(
        loginUser.fulfilled,
        (
          state,
          action
        ) => {
          state.loading = false;

          state.user =
            action.payload.user;

          state.token =
            action.payload.token;

          state.isAuthenticated =
            true;
        }
      )

      /* =========================
         LOGIN FAILED
      ========================= */

      .addCase(
        loginUser.rejected,
        (
          state,
          action
        ) => {
          state.loading = false;

          state.error =
            action.payload ??
            "Login failed";
        }
      )

      /* =========================
         REGISTER PENDING
      ========================= */

      .addCase(
        registerUser.pending,
        (state) => {
          state.loading = true;

          state.error = null;
        }
      )

      /* =========================
         REGISTER SUCCESS
      ========================= */

      .addCase(
        registerUser.fulfilled,
        (state, action) => {
          state.loading = false;
          state.error = null;

          if (action.payload?.token && action.payload?.user) {
            state.token = action.payload.token;
            state.user = action.payload.user;
            state.isAuthenticated = true;
          }
        }
      )

      /* =========================
         REGISTER FAILED
      ========================= */

      .addCase(
        registerUser.rejected,
        (
          state,
          action
        ) => {
          state.loading = false;

          state.error =
            action.payload ??
            "Registration failed";
        }
      );
  },
});

/* =========================
   ACTIONS
========================= */

export const {
  logout,
  clearError,
  setUser,
} = authSlice.actions;

/* =========================
   SELECTORS
========================= */

export const selectAuth = (
  state: RootState
) => state.auth;

export const selectUser = (
  state: RootState
) => state.auth.user;

export const selectToken = (
  state: RootState
) => state.auth.token;

export const selectIsAuthenticated = (
  state: RootState
) =>
  state.auth.isAuthenticated;

/* =========================
   REDUCER
========================= */

export default authSlice.reducer;