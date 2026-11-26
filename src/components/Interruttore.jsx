function Interruttore(props) {

	const { stato, onPress } = props;

	return (
		<button onClick={onPress}>
			Clicca per {stato ? "spegnere" : "accendere"}
		</button>
	);
}

export default Interruttore;