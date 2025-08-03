const array = (arr1, arr2, index) => {
    if (index < 0 || index > arr1.length) {
        console.log("chua hop le");
        return;
    }

    const result = [];
    for (let i = 0; i < arr1.length; i++) {
        if (i === index) {
            for (let j = 0; j < arr2.length; j++) {
                result.push(arr2[j]);
            }
        }
        result.push(arr1[i]);
    }

    if (index === arr1.length) {
        for (let j = 0; j < arr2.length; j++) {
            result.push(arr2[j]);
        }
    }
    console.log(result);
};
array([1, 2, 3, 7], [4, 5, 6], 3);