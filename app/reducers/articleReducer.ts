export default function articleReducer(
  state = [],
  action: { type: string; text: string }
) {
  switch (action.type) {
    case "ADD_TODO":
      return state.concat([action.text as never]);
    default:
      return state;
  }
}
