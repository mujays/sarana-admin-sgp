export const trueOrFalse = (value: boolean) => {
  if (value) {
    return (
      <div className="bg-green-100 text-green-600 rounded-full w-10 text-xs font-bold h-6 flex justify-center items-center">
        <span>Ya</span>
      </div>
    );
  } else {
    return (
      <div className="bg-red-100 text-red-600 rounded-full w-16 text-xs font-bold h-6 flex justify-center items-center">
        <span>Tidak</span>
      </div>
    );
  }
};
