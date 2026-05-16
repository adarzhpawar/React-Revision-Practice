const Card = ({data}) => {
  return (
    <div className="w-full h-48 sm:h-56 md:h-64 lg:h-72 rounded-2xl bg-bg transition-transform hover:scale-105 font-space text-white flex flex-col items-center justify-center">
        <h1 className="text-3xl">{data.name}</h1>
        <p>{data.role}</p>
    </div>
  )
}

export default Card