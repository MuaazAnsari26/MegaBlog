import {createSlice} from "@reduxjs/toolkit";

const initialState = {
  status: false,
  userData: null,
  }


const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {  
      login: (state, action) => {
        state.status = true;
        state.userData = action.payload.userData;
      },

      logout: (state) => {//is baar payload ki zaroorat nahi thi isliye
        state.status = false;
        state.userData = null;
      }
  }

});

export const {login, logout} = authSlice.actions;//we know ki actions ko bhi export krte hai
export default authSlice.reducer;//aur reducer ko bhi
