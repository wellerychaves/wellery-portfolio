import { type Dispatch, type SetStateAction, useEffect, useState } from "react";

type Response<T> = [T, Dispatch<SetStateAction<T>>];

const usePersistedState = <T>(key: string, initialState: T): Response<T> => {
	const [state, setState] = useState<T>(() => {
		try {
			const storageValue = localStorage.getItem(key);
			return storageValue ? ((JSON.parse(storageValue) as T | null) ?? initialState) : initialState;
		} catch {
			return initialState;
		}
	});

	useEffect(() => {
		try {
			localStorage.setItem(key, JSON.stringify(state));
		} catch {
			return;
		}
	}, [key, state]);

	return [state, setState];
};

export default usePersistedState;
