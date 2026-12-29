DO $migration$
DECLARE
  submissions regclass := to_regclass('public.wanky_interest_submissions');
  product_attnum smallint;
  product_check_count integer;
  product_check_definition text;
  product_check_validated boolean;
BEGIN
  IF submissions IS NULL THEN
    RAISE EXCEPTION 'Expected public.wanky_interest_submissions to exist';
  END IF;

  SELECT attnum
  INTO product_attnum
  FROM pg_attribute
  WHERE attrelid = submissions
    AND attname = 'product'
    AND atttypid = 'text'::regtype
    AND attnotnull
    AND NOT attisdropped;

  IF product_attnum IS NULL THEN
    RAISE EXCEPTION 'Expected product to be a non-null text column';
  END IF;

  IF EXISTS (
    SELECT 1
    FROM pg_attribute
    WHERE attrelid = submissions
      AND attname = 'interests'
      AND NOT attisdropped
  ) THEN
    RAISE EXCEPTION 'Unexpected interests column already exists';
  END IF;

  SELECT count(*)
  INTO product_check_count
  FROM pg_constraint
  WHERE conrelid = submissions
    AND contype = 'c'
    AND product_attnum = ANY (conkey);

  IF product_check_count <> 1 THEN
    RAISE EXCEPTION 'Expected exactly one CHECK constraint involving product';
  END IF;

  SELECT pg_get_constraintdef(oid), convalidated
  INTO product_check_definition, product_check_validated
  FROM pg_constraint
  WHERE conrelid = submissions
    AND conname = 'wanky_interest_submissions_product_check'
    AND contype = 'c'
    AND conkey = ARRAY[product_attnum]::smallint[];

  IF product_check_definition IS DISTINCT FROM
    'CHECK ((product = ANY (ARRAY[''ers''::text, ''wanky-cloud''::text, ''wanky-ai''::text, ''wanky-protect''::text, ''software-services''::text, ''partnership''::text])))'
    OR product_check_validated IS DISTINCT FROM true
  THEN
    RAISE EXCEPTION 'The validated product CHECK constraint does not match the checked-in base migration';
  END IF;
END;
$migration$;

ALTER TABLE public.wanky_interest_submissions
  ADD COLUMN interests text[];

ALTER TABLE public.wanky_interest_submissions
  DROP CONSTRAINT wanky_interest_submissions_product_check;

ALTER TABLE public.wanky_interest_submissions
  ADD CONSTRAINT wanky_interest_submissions_product_check
  CHECK (product IN (
    'ers',
    'wanky-cloud',
    'wanky-ai',
    'wanky-protect',
    'software-services',
    'partnership',
    'investment',
    'careers',
    'classroom',
    'other'
  ));

ALTER TABLE public.wanky_interest_submissions
  ADD CONSTRAINT wanky_interest_submissions_interests_check
  CHECK (
    interests IS NULL
    OR CASE
      WHEN array_ndims(interests) IS DISTINCT FROM 1 THEN false
      ELSE cardinality(interests) BETWEEN 1 AND 10
        AND array_lower(interests, 1) = 1
        AND array_position(interests, NULL) IS NULL
        AND interests <@ ARRAY[
          'ers',
          'wanky-cloud',
          'wanky-ai',
          'wanky-protect',
          'software-services',
          'partnership',
          'investment',
          'careers',
          'classroom',
          'other'
        ]::text[]
        AND product = interests[1]
    END
  );