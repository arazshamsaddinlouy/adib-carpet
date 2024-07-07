import { combineReducers } from "@reduxjs/toolkit";
import articleReducer from "./articleReducer";

const rootReducer = combineReducers({ articles: articleReducer });
// This would produce the following state object
{
  articles: {
    // ... potatoes, and other state managed by the potatoReducer ...
  }
}

export default rootReducer;
