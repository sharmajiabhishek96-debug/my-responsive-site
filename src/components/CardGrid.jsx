const CardGrid = () => {
    const cardData = [
        { title: "Card 1", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
        { title: "Card 2", description: "Nulla facilisi. Integer a justo vel sapien rhoncus efficitur." },
        { title: "Card 3", description: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." },
        { title: "Card 4", description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris." },
        { title: "Card 5", description: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum." },
        { title: "Card 6", description: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia." },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {cardData.map((card, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <h2 className="text-xl font-semibold text-gray-800 mb-2">{card.title}</h2>
                    <p className="text-gray-600">{card.description}</p>
                </div>
            ))}
        </div>
    );
};

export default CardGrid;