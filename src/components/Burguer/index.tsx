import { StyledBurguer } from "./styles";

const Burguer = ({ onClick, isOpen }: { onClick: () => void; isOpen: boolean }) => {
	return (
		<StyledBurguer
			type="button"
			aria-label={isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
			aria-expanded={isOpen}
			onClick={onClick}
		>
			<div />
			<div />
			<div />
		</StyledBurguer>
	);
};

export default Burguer;
