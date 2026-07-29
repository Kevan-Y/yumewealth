import * as aws from '@pulumi/aws';
import * as pulumi from '@pulumi/pulumi';

export const getLambdaArn = (
  key: string,
  opts?: pulumi.InvokeOptions,
): pulumi.Output<string> => {
  return pulumi.output(aws.ssm.getParameter({ name: key }, opts)).value;
};
