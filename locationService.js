const locationGroup=[
    ["Dhanmondi","Mohammadpur","Shyamoli","Kalabagan"]
];
function getNearbyAreas(userLocation){
    const group=locationGroup.find(group=>group.includes(userLocation))

    return group||[userLocation];
};



export{getNearbyAreas,locationGroup};