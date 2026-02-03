const initialState = {
  dark: false,
};

export const themeReducer = (state = initialState, action) => {
  switch (action.type) {
    case "TOGGLE_THEME":
      return { dark: !state.dark };

    default:
      return state;
  }
};
