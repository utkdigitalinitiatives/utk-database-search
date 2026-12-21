const symphony = {
    title: {
        type: 'input',
        label: 'Search by Symphony title',
        placeholder: 'Title',
        name: 'title',
    },
    composer: {
        type: 'input',
        label: "Search by Composers' name",
        placeholder: "Composer's Name",
        name: 'composer_name'
    },
    author: {
        type: 'input',
        label: "Search by Authors' name",
        placeholder: "Authors's Name",
        name: 'author_name'
    },
    season: {
        type: 'input',
        label: 'Search by Season',
        placeholder: 'E.g.  1st Season 1935-36',
        name: 'season'
    },
    date: {
        type: 'input',
        label: 'Search by a Date',
        placeholder: 'E.g. Nov.24 or Apr.23',
        name: 'date',
    }
}


export default symphony;
