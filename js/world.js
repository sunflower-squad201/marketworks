(function () {
  const landmarks = [
    ['Market Square', '#d99149'],
    ['Broker Office', '#d26e61'],
    ['Risk Gate', '#8a76ad'],
    ['Liquidity Yard', '#5d9a78'],
    ['Quote Tower', '#5687aa'],
    ['Routing Hall', '#c09b52'],
    ['Exchange', '#556f9d'],
    ['Trade Press', '#b81f47'],
    ['Chart Factory', '#518b80'],
    ['Portfolio House', '#ab7ba0'],
    ['Clearing House', '#b46d4b'],
    ['Settlement Vault', '#67876a']
  ];

  const points = [[110,160],[270,160],[430,160],[590,160],[590,340],[430,340],
    [270,340],[110,340],[110,520],[270,520],[430,520],[590,520]];
  const stations = landmarks.map(([name, color], index) => {
    const [x,y] = points[index];
    return {name, color, x, y};
  });
  window.World = {stations, route: Iso.makeRoute([[30,160], ...points])};
})();
