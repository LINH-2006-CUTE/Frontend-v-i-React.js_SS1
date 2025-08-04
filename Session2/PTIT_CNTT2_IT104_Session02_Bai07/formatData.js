function formatDate(dateStr) {
  const date = new Date(dateStr);
  const day = date.getDate();
  const month = date.getMonth()+1; 
  const year = date.getFullYear();

  return `${formattedDay}/${formattedMonth}/${year}`;
}
export{formatDate};
