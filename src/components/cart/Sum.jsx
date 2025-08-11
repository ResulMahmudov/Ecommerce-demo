import React from 'react'

import { Button } from 'antd';

const Sum = ({ title, count }) => {
  return (
    <div className="flex items-center justify-between">
      <p className="text-blue-500">{title} :</p>
      <p>{count}</p>
    </div>
  );
}

export default Sum