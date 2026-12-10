export const validate = (schema, source = 'body') => (req, res, next) => {
  const result = schema.safeParse(req[source]);
  if (!result.success) {
    return res.status(400).json({
      message: 'Validation error',
      errors: result.error.flatten().fieldErrors,
    });
  }
  
  if (source === 'body') req.body = result.data;
  else req.validated = { ...req.validated, [source]: result.data };
  next();
};