import {
  createStore,
  action,
  type Action /*  thunk, computed */,
} from "easy-peasy";

export type careerItems = {};

export type Model = {
  isClicked: boolean;
  handleToggle: Action<Model>;
  careers: careerItems[];
  setCareers: Action<Model, careerItems[]>;
};

const storeModel: Model = {
  isClicked: false,
  handleToggle: action((state) => {
    state.isClicked = !state.isClicked;
  }),
  careers: [],
  setCareers: action((state, payload) => {
    state.careers = payload;
  }),
};

export default createStore<Model>(storeModel);
