import {notFound, redirect} from "next/navigation";

const Page = async ({params, searchParams}: PageProps<'/articles/[slug]'>) => {
	console.log(await searchParams)
	console.log(await params)

	const {id} = await searchParams;

	if(!id) {
		// redirect('/articles/')
		notFound()
	}

	return (
		<div>
			News detail
		</div>
	);
};

export default Page;