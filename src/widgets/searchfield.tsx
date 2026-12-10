'use client'

import { Input } from "@/shared/ui/input";
import {Button} from "@/shared/ui/button";
import {useRouter} from "next/navigation";

const Searchfield = ({initialQuery = ''}) => {
	const router = useRouter();

	const handleSearch = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault()

		const searchQuery = event.target.query.value
		console.log(searchQuery)

		if(!searchQuery.trim()){
			return
		}

		router.push(`/articles?query=${encodeURIComponent(searchQuery)}`);
	}

	return (
		<form onSubmit={handleSearch}>
			<Button>Найти</Button>
			<Input
				name="query"
				defaultValue={initialQuery}
			/>
		</form>
	);
};

export default Searchfield;