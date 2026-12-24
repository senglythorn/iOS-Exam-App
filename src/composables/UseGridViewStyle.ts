import { ref } from 'vue';

const useGridViewStyle = (tabGridView: string) => {
  const gridView = ref();

  if (tabGridView == 'true') {
    gridView.value = true;
  } else {
    gridView.value = false;
  }

  return { useGridViewStyle, gridView };
};
export default useGridViewStyle;
