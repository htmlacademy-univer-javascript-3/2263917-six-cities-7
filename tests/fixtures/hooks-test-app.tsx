import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from '../../src/store';
import { useAppDispatch, useAppSelector } from '../../src/hooks';
import { changeCity } from '../../src/store/action';

const HooksTestComponent = () => {
  const state = useAppSelector((currentState) => currentState);
  const dispatch = useAppDispatch();

  return (
    <div>
      <output data-testid="selected-state">
        {JSON.stringify(state)}
      </output>

      <button
        type="button"
        onClick={() => dispatch(changeCity('Amsterdam'))}
      >
        Change city
      </button>
    </div>
  );
};

export const mountHooksTestApp = (container: HTMLElement) => {
  const root = createRoot(container);

  root.render(
    <Provider store={store}>
      <HooksTestComponent />
    </Provider>
  );

  return root;
};
