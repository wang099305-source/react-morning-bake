function PageTitle({ title, description }) {
  return (
    <div className="mb-8 border-b border-gray-200 pb-4">

      <h2 className="text-3xl  font-bold text-orange-800 text-center">
        {title}
      </h2>

      <p className="mt-2 text-gray-600">
        {description}
      </p>

    </div>
  )
}

export default PageTitle