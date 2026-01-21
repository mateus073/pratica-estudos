import { PostsComp } from "./componentes/posts";


export const Page = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1>vamos trabalhar com requisisoes hj</h1>
        <PostsComp></PostsComp>
      </main>
    </div>
  );
}

export default Page
