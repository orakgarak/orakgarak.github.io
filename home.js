const oldLinks = {'#games': 'games.html', '#studio': 'about.html'};
if (oldLinks[location.hash]) location.replace(oldLinks[location.hash] + location.search);
