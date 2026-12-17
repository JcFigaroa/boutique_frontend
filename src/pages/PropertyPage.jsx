function PropertyPage() {
    return (
        <>
            <div className="relative bg-white">
                <div className="absolute inset-0">
                    <img    
                        className="h-full w-full object-cover"
                        src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80"
                        alt="Boutique hotel pool surrounded by palm trees"
                    />
                    <div className="absolute inset-0 bg-[#607938]/50 mix-blend-multiply" />
                </div>
                <div className="relative mx-auto max-w-7xl py-24 px-4 sm:py-32 sm:px-6 lg:px-8">
                    <h1 className="text-center text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                        Explore Our Property
                    </h1>
                    <p className="mx-auto mt-6 max-w-lg text-center text-xl text-white sm:max-w-3xl">
                        Discover the beauty and serenity of our boutique property, where every detail is designed for your comfort and relaxation. From lush gardens to tranquil pools, immerse yourself in a haven of peace and luxury.
                    </p>
                </div>
            </div>
        </>
    );
}

export default PropertyPage;