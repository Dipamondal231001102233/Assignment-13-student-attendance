const loggerMiddleware = (storeAPI) => (next) => (action) => {
  console.log("Action:", action.type);

  const result = next(action);

  console.log("Updated Redux State:", storeAPI.getState());

  return result;
};

export default loggerMiddleware;