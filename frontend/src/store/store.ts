import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./slices/authSlice";
import tenantReducer from "./slices/tenantSlice";
import hrReducer from "./slices/hrSlice";
import financeReducer from "./slices/financeSlice";
import supplyChainReducer from "./slices/supplyChainSlice";
import dashboardReducer from "./slices/dashboardSlice";
import notificationReducer from "./slices/notificationSlice";


export const store = configureStore({
  reducer: {
    auth: authReducer,
    tenant: tenantReducer,
    hr: hrReducer,
    finance: financeReducer,
    supplyChain: supplyChainReducer,
    dashboard: dashboardReducer,
    notification: notificationReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;