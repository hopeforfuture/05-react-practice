import useToggle from "./useToggle";

const ShowHide = () => {
  const { show, toggle } = useToggle(true);

  return (
    <>
      <h2>Explore Custom Hook</h2>
      <button onClick={toggle}>Toggle</button>
      {show && <h4>Show Some Stuff</h4>}
    </>
  );
};

export default ShowHide;
